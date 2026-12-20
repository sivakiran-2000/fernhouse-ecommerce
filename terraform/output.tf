
output "bucket_name" {
  description = "Name of the Fernhouse S3 bucket"
  value       = aws_s3_bucket.website.bucket
}
