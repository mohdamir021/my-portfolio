#!/usr/bin/env bash
set -euo pipefail

BUCKET="${S3_BUCKET:-first-bucky-01}"
REGION="${AWS_REGION:-us-east-1}"
DISTRIBUTION_ID="${CF_DISTRIBUTION_ID:-E3OTOT511SNQKB}"

aws s3 sync build/ "s3://${BUCKET}/" --delete --region "${REGION}"
aws cloudfront create-invalidation --distribution-id "${DISTRIBUTION_ID}" --paths "/*"
