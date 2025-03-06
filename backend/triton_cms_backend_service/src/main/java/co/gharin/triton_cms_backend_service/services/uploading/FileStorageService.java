package co.gharin.triton_cms_backend_service.services.uploading;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService implements IFileStorageService {

    private final static String storageServerTrash = File.separator + "trash";
    private final String storageServerPath;

    public FileStorageService(@Value("${attachment_server_path}") String storageServerPath) {
        this.storageServerPath = storageServerPath;
    }

    //    Not Sure
    @Override
    public void createDirectory() {

    }

    /*
     * save file in to path in server
     * */
    @Override
    public void saveFile(MultipartFile file, String fileUniqName) throws IOException {
        Path uploadPath = Path.of(storageServerPath, fileUniqName);
        Files.copy(file.getInputStream(), uploadPath, StandardCopyOption.REPLACE_EXISTING);
    }

    @Override
    public void deleteFileFromTrash(String filename) throws IOException {
        Path trashPath = Path.of(storageServerPath + storageServerTrash, filename);
        if (Files.exists(trashPath)) {
            Files.delete(trashPath);
        } else {
            throw new FileNotFoundException("file not found with this name " + filename);
        }
    }

    @Override
    public Resource getFile(String fileName) {
        return null;
    }

    @Override
    public void moveFileToTrash(String filename) throws IOException {
        Path uploadPath = Path.of(storageServerPath, filename);
        Path target = Path.of(storageServerPath + storageServerTrash, filename);
        if (Files.exists(uploadPath)) {
            Files.move(uploadPath, target, StandardCopyOption.REPLACE_EXISTING);
        } else {
            throw new FileNotFoundException("file not found with this name " + filename);
        }
    }

    @Override
    public void restoreFileFromTrash(String filename) throws IOException {
        Path trashPath = Path.of(storageServerPath + storageServerTrash, filename);
        Path target = Path.of(storageServerPath, filename);
        if (Files.exists(trashPath)) {
            Files.move(trashPath, target, StandardCopyOption.REPLACE_EXISTING);
        } else {
            throw new FileNotFoundException("file not found with this name " + filename);
        }
    }

    @Override
    public void deleteFileFromUploads(String filename) throws IOException {
        Path trashPath = Path.of(storageServerPath , filename);
        if (Files.exists(trashPath)) {
            Files.delete(trashPath);
        } else {
            throw new FileNotFoundException("file not found with this name " + filename);
        }
    }
}
