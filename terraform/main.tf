
resource "aws_s3_bucket" "website" {
  bucket = "fernhouse-ecommerce-devops-2026"

  tags = {
    Name        = "Fernhouse Website"
    Environment = "Dev"
    Project     = "E-commerce"
  }
}
