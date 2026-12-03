param(
    [Parameter(Mandatory = $true)]
    [string]$ZipPath
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.IO.Compression.FileSystem

$archive = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $ZipPath).Path)
try {
    $entry = $archive.GetEntry('10795.jpg')
    if ($null -eq $entry) { throw '10795.jpg was not found in the archive.' }
    $stream = $entry.Open()
    try {
        $source = [System.Drawing.Image]::FromStream($stream)
        try {
            if ($source.Width -ne 3333 -or $source.Height -ne 5583) {
                throw 'Expected a 3333 x 5583 sheet containing the four seasonal banners.'
            }

            $target = Join-Path (Split-Path -Parent $PSScriptRoot) 'src/assets/themes'
            New-Item -ItemType Directory -Path $target -Force | Out-Null
            $tops = [ordered]@{ spring = 0; summer = 1410; autumn = 2828; winter = 4251 }
            $size = [System.Drawing.Rectangle]::new(0, 0, 1500, 600)
            foreach ($season in $tops.Keys) {
                $bitmap = [System.Drawing.Bitmap]::new($size.Width, $size.Height)
                try {
                    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
                    try {
                        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                        $crop = [System.Drawing.Rectangle]::new(0, $tops[$season], 3333, 1332)
                        $graphics.DrawImage($source, $size, $crop, [System.Drawing.GraphicsUnit]::Pixel)
                    } finally {
                        $graphics.Dispose()
                    }
                    $bitmap.Save((Join-Path $target "$season.jpg"), [System.Drawing.Imaging.ImageFormat]::Jpeg)
                } finally {
                    $bitmap.Dispose()
                }
            }
        } finally {
            $source.Dispose()
        }
    } finally {
        $stream.Dispose()
    }
} finally {
    $archive.Dispose()
}
