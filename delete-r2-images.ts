import { S3Client, ListObjectsV2Command, DeleteObjectsCommand } from "@aws-sdk/client-s3";

// Use same config as your app
const BUCKET = process.env.NEXT_PUBLIC_R2_BUCKET!;
const endpoint = process.env.R2_ENDPOINT!;

// Remove bucket name from endpoint if it's included
const cleanEndpoint = endpoint.replace(`/${BUCKET}`, '');

const s3 = new S3Client({
  region: process.env.R2_REGION || "auto",
  endpoint: cleanEndpoint,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
  },
  forcePathStyle: true,
});

async function clearBucket() {
  console.log(`🗑️  Clearing ALL files from bucket: ${BUCKET}`);
  console.log(`🔗 Original endpoint: ${endpoint}`);
  console.log(`🔗 Clean endpoint: ${cleanEndpoint}`);
  
  let totalDeleted = 0;
  let continuationToken: string | undefined;

  try {
    while (true) {
      // List objects
      console.log(`📋 Listing objects...`);
      const listResponse = await s3.send(new ListObjectsV2Command({
        Bucket: BUCKET,
        ContinuationToken: continuationToken,
        MaxKeys: 1000,
      }));

      const objects = listResponse.Contents || [];
      console.log(`Found ${objects.length} objects`);
      
      if (objects.length === 0) {
        console.log(`✅ No more objects to delete. Total deleted: ${totalDeleted}`);
        break;
      }

      // Show first few object keys for debugging
      console.log(`First few objects:`, objects.slice(0, 3).map(obj => obj.Key));

      // Delete objects in batch
      const deleteResponse = await s3.send(new DeleteObjectsCommand({
        Bucket: BUCKET,
        Delete: {
          Objects: objects.map(obj => ({ Key: obj.Key! })),
          Quiet: false, // Show errors if any
        },
      }));

      const deleted = deleteResponse.Deleted?.length || 0;
      const errors = deleteResponse.Errors?.length || 0;
      
      totalDeleted += deleted;
      console.log(`✅ Deleted ${deleted} objects (total: ${totalDeleted})`);
      
      if (errors > 0) {
        console.log(`❌ Errors:`, deleteResponse.Errors);
      }

      // Continue if there are more objects
      if (!listResponse.IsTruncated) break;
      continuationToken = listResponse.NextContinuationToken;
    }

    console.log(`🎉 Done! Deleted ${totalDeleted} objects total.`);
  } catch (error) {
    console.error(`❌ Error:`, error);
    
    // Try to list just to see if bucket is accessible
    try {
      console.log(`🔍 Testing bucket access...`);
      const testList = await s3.send(new ListObjectsV2Command({
        Bucket: BUCKET,
        MaxKeys: 1,
      }));
      console.log(`✅ Bucket accessible. Object count in first page: ${testList.Contents?.length || 0}`);
    } catch (testError) {
      console.error(`❌ Cannot access bucket:`, testError);
    }
  }
}

clearBucket().catch(console.error);
