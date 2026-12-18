$dest = 'D:\Projects\ART\src\assets'
$urls = @{
  'service-artwork.webp' = 'https://lovable-uploads.s3.eu-central-1.amazonaws.com/uploads/2ytytjv5799tsvtjdwfftj1e65/4fdbf7bc-ddb3-4672-8884-2977501a3cfb.webp'
  'service-sketching.webp' = 'https://lovable-uploads.s3.eu-central-1.amazonaws.com/uploads/2ytytjv5799tsvtjdwfftj1e65/157eb6a7-b124-4f51-b844-307963d33ef0.webp'
  'service-painting.webp' = 'https://lovable-uploads.s3.eu-central-1.amazonaws.com/uploads/2ytytjv5799tsvtjdwfftj1e65/b29ae160-aa7b-4ef9-ad39-e58f2fb322f2.webp'
  'service-shirt.webp' = 'https://lovable-uploads.s3.eu-central-1.amazonaws.com/uploads/2ytytjv5799tsvtjdwfftj1e65/7aef3566-ff60-4786-834f-015f6cfb086e.webp'
  'service-letters.webp' = 'https://lovable-uploads.s3.eu-central-1.amazonaws.com/uploads/2ytytjv5799tsvtjdwfftj1e65/9aeb3b38-e67d-418a-9f55-7cf0cbbffb0f.webp'
  'service-hamper.webp' = 'https://lovable-uploads.s3.eu-central-1.amazonaws.com/uploads/2ytytjv5799tsvtjdwfftj1e65/157d60fc-dd72-46e3-a609-b6aa28d408ee.webp'
  'hero-art.webp' = 'https://lovable-uploads.s3.eu-central-1.amazonaws.com/uploads/2ytytjv5799tsvtjdwfftj1e65/7a82bcf2-1b12-42fe-bdc0-305f889c25da.webp'
  'classes-sketch.webp' = 'https://hiddendump-art22.lovable.app/assets/classes-sketch-CPn563QG.webp'
  'about-studio.webp' = 'https://hiddendump-art22.lovable.app/assets/about-studio-1xI7y7_F.webp'
}

foreach ($name in $urls.Keys) {
  $u = $urls[$name]
  $out = Join-Path $dest $name
  Invoke-WebRequest -Uri $u -OutFile $out
  $len = (Get-Item $out).Length
  Write-Host "Downloaded $name : $len bytes"
}
