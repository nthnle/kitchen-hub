# Finds faces in photos with the face detector built into Windows (Windows.Media.FaceAnalysis).
# Used by server.js so the slideshow can keep faces in view when it crops a photo.
# Takes a text file with one image path per line (already upright and shrunk by the server);
# prints one JSON line per image: {"file": ..., "w": ..., "h": ..., "faces": [[x, y, w, h], ...]} in pixels.
param([Parameter(Mandatory)][string]$List)
$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime]
$null = [Windows.Media.FaceAnalysis.FaceDetector, Windows.Media.FaceAnalysis, ContentType = WindowsRuntime]

# Windows' APIs are async; PowerShell 5.1 waits on them through .NET tasks.
$asTask = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
} | Select-Object -First 1
function Wait-Op($op, [Type]$type) {
    $task = $asTask.MakeGenericMethod($type).Invoke($null, @($op))
    [void]$task.Wait(-1)
    $task.Result
}

if (-not [Windows.Media.FaceAnalysis.FaceDetector]::IsSupported) { Write-Error 'Face detection is not available on this PC' }
$detector = Wait-Op ([Windows.Media.FaceAnalysis.FaceDetector]::CreateAsync()) ([Windows.Media.FaceAnalysis.FaceDetector])
$gray = [Windows.Graphics.Imaging.BitmapPixelFormat]::Gray8

foreach ($path in [IO.File]::ReadAllLines($List)) {
    if (-not $path) { continue }
    try {
        $file = Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($path)) ([Windows.Storage.StorageFile])
        $stream = Wait-Op ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
        try {
            $decoder = Wait-Op ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
            $bitmap = Wait-Op ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
            $bitmap = [Windows.Graphics.Imaging.SoftwareBitmap]::Convert($bitmap, $gray)
            $found = Wait-Op ($detector.DetectFacesAsync($bitmap)) ([System.Collections.Generic.IList[Windows.Media.FaceAnalysis.DetectedFace]])
            $faces = @($found | ForEach-Object { , @($_.FaceBox.X, $_.FaceBox.Y, $_.FaceBox.Width, $_.FaceBox.Height) })
            [pscustomobject]@{ file = $path; w = $bitmap.PixelWidth; h = $bitmap.PixelHeight; faces = $faces } | ConvertTo-Json -Compress -Depth 4
        } finally { $stream.Dispose() }
    } catch {
        [pscustomobject]@{ file = $path; error = $_.Exception.Message } | ConvertTo-Json -Compress
    }
}
