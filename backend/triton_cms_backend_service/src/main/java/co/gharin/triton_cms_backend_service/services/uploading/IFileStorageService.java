package co.gharin.triton_cms_backend_service.services.uploading;

import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface IFileStorageService {
    void createDirectory();

    void saveFile(MultipartFile file , String fileUniqName) throws IOException;

    void deleteFileFromTrash(String filename) throws IOException;

    Resource getFile(String fileName);

    void moveFileToTrash(String filename) throws IOException;
    
    void restoreFileFromTrash(String filename) throws IOException;

    void deleteFileFromUploads(String filename) throws IOException;

}
