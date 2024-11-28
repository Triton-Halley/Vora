package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.dto.requests.CreateAttachment;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.attachments.IAttachmentsDBService;
import co.gharin.triton_cms_backend_service.services.uploading.IFileStorageService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.transaction.NotSupportedException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Objects;
import java.util.UUID;

@RestController
//interface
//interface
//interface
@RequestMapping("/api/v1/interface/attachments/")
public class AttachmentInterfaceController {
    private final IFileStorageService fileStorageService;
    private final IAttachmentsDBService attachmentsDBService;
    private final IUtilityFunctionsService utilityFunctionsService;

    public AttachmentInterfaceController(IFileStorageService fileStorageService, IAttachmentsDBService attachmentsDBService, IUtilityFunctionsService utilityFunctionsService) {
        this.fileStorageService = fileStorageService;
        this.attachmentsDBService = attachmentsDBService;
        this.utilityFunctionsService = utilityFunctionsService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadAttachment(@RequestParam("file") MultipartFile file) throws IOException, NotSupportedException {

        var type = file.getContentType();
        if (type != null && (type.startsWith("image/") || type.startsWith("video/") ||  type.startsWith("application/pdf"))) {
            var fileExtension = Objects.requireNonNull(file.getOriginalFilename()).substring(file.getOriginalFilename().indexOf("."));
            var fileUniqName = UUID.randomUUID() + fileExtension;
            var newAttach = new CreateAttachment();
            newAttach.setFileName(fileUniqName);
            newAttach.setType(type);
            fileStorageService.saveFile(file, fileUniqName);
            var attachment = attachmentsDBService.createAttachment(newAttach);
            return ResponseEntity.ok(attachment);
        } else {
            throw new NotSupportedException(type + " file not supported");
        }
    }

    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteAttachment(@RequestParam(required = true) UUID attachment_id) throws IOException {
        var attachment = attachmentsDBService.getAttachmentById(attachment_id);
        fileStorageService.deleteFileFromUploads(attachment.getFile_name());
        attachmentsDBService.deleteAttachment(attachment_id);
        return ResponseEntity.ok(new ResponseWithMessage("Attachment.successfully.deleted"));
    }
}
