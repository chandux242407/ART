Add-Type -AssemblyName System.Drawing

$srcPath = "C:/Users/chand/.gemini/antigravity/brain/d59c4a7c-9f34-4a6e-8abd-bb38bfe3570a/.user_uploaded/media_1795361657363_399619b9.jpg"
$destDir = "D:/Projects/ART/src/assets"

$bmp = [System.Drawing.Bitmap]::new($srcPath)
Write-Host "Image Size: $($bmp.Width) x $($bmp.Height)"

function Crop-Image($x, $y, $w, $h, $name) {
    $scale = 2.5
    $tw = [int]($w * $scale)
    $th = [int]($h * $scale)
    $rect = [System.Drawing.Rectangle]::new($x, $y, $w, $h)
    $target = [System.Drawing.Bitmap]::new($tw, $th)
    $g = [System.Drawing.Graphics]::FromImage($target)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $destRect = [System.Drawing.Rectangle]::new(0, 0, $tw, $th)
    $g.DrawImage($bmp, $destRect, $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    
    $outPath = Join-Path $destDir "$name.jpg"
    $target.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $target.Dispose()
    Write-Host "Saved high-res $name to $outPath ($tw x $th)"
}

# 1. Six Services cards (Y = 356, H = 166)
Crop-Image 18 356 114 166 "service-artwork"
Crop-Image 142 356 110 166 "service-sketching"
Crop-Image 262 356 114 166 "service-painting"
Crop-Image 386 356 116 166 "service-shirt"
Crop-Image 510 356 113 166 "service-letters"
Crop-Image 633 356 110 166 "service-hamper"

# Let's crop hero note with washi tape and margins:
# In the poster, the note sits between x=505 and x=715, y=65 and y=305
Crop-Image 505 60 215 250 "hero-turning-ideas-note"

# Easel scene: bottom left from x=0 to 260, y=640 to 980
Crop-Image 0 640 260 340 "easel-studio-scene"

# Classes card: from x=525 to 760, y=660 to 960
Crop-Image 525 660 235 300 "classes-note-card"

# Middle watercolor brush: from x=240 to 520, y=680 to 880
Crop-Image 240 680 280 200 "watercolor-quote-brush"

# Palette and brushes top right corner: from x=410 to 770, y=0 to 290
Crop-Image 410 0 360 290 "hero-palette-top"


# 6. Top left title branding "Art That Speaks"
Crop-Image 15 0 380 230 "art-that-speaks-header"

# Also save full copy of reference
Copy-Item $srcPath (Join-Path $destDir "poster-reference.jpg") -Force
Write-Host "All assets successfully extracted!"
