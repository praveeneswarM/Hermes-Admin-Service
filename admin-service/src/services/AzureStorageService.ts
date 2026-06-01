import {
  BlobServiceClient,
  generateBlobSASQueryParameters,
  BlobSASPermissions,
  SASProtocol,
  StorageSharedKeyCredential
} from '@azure/storage-blob';
import { config } from '../config';

export class AzureStorageService {
  private blobServiceClient: BlobServiceClient | null = null;
  private accountName: string = process.env.AZURE_STORAGE_ACCOUNT_NAME || '';
  private accountKey: string = process.env.AZURE_STORAGE_ACCOUNT_KEY || '';

  constructor() {
    if (config.azureStorageConnectionString) {
      try {
        this.blobServiceClient = BlobServiceClient.fromConnectionString(config.azureStorageConnectionString);
        
        // Parse account name and key from connection string for SAS generation
        const nameMatch = config.azureStorageConnectionString.match(/AccountName=([^;]+)/);
        const keyMatch = config.azureStorageConnectionString.match(/AccountKey=([^;]+)/);
        
        if (nameMatch) this.accountName = nameMatch[1];
        if (keyMatch) this.accountKey = keyMatch[1];
      } catch (err) {
        console.error('Failed to parse Azure Blob connection string. SAS fallback activated.', err);
      }
    }
  }

  async generateReadSasUrl(containerName: string, blobName: string): Promise<string> {
    const activeContainer = containerName || config.azureStorageContainer;

    // Resilient Fallback: If no credential configuration keys are available, return mock local file preview url
    if (!this.blobServiceClient || !this.accountName || !this.accountKey) {
      return `/mock-documents/${activeContainer}/${blobName}`;
    }

    try {
      const containerClient = this.blobServiceClient.getContainerClient(activeContainer);
      const blobClient = containerClient.getBlobClient(blobName);

      const startsOn = new Date();
      const expiresOn = new Date();
      expiresOn.setHours(startsOn.getHours() + 1); // SAS link valid for 1 hour

      const sharedKeyCredential = new StorageSharedKeyCredential(this.accountName, this.accountKey);

      const sasToken = generateBlobSASQueryParameters(
        {
          containerName: activeContainer,
          blobName: blobName,
          permissions: BlobSASPermissions.parse('r'), // Read permission only
          startsOn,
          expiresOn,
          protocol: SASProtocol.HttpsAndHttp
        },
        sharedKeyCredential
      ).toString();

      return `${blobClient.url}?${sasToken}`;
    } catch (err) {
      console.error(`Error generating SAS url for ${blobName}. Activated local fallback.`, err);
      return `/mock-documents/${activeContainer}/${blobName}`;
    }
  }
}
export const azureStorageService = new AzureStorageService();
