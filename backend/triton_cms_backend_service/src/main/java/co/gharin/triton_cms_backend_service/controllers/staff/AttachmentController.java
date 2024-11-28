package co.gharin.triton_cms_backend_service.controllers.staff;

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
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/attachments")
public class AttachmentController {

    private final IFileStorageService fileStorageService;
    private final IAttachmentsDBService attachmentsDBService;
    private final IUtilityFunctionsService utilityFunctionsService;
    public AttachmentController(IFileStorageService fileStorageService, IAttachmentsDBService attachmentsDBService, IUtilityFunctionsService utilityFunctionsService) {
        this.fileStorageService = fileStorageService;
        this.attachmentsDBService = attachmentsDBService;
        this.utilityFunctionsService = utilityFunctionsService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadAttachment(@RequestParam("file") MultipartFile file) throws IOException, NotSupportedException {

        var type = file.getContentType();
        if (type != null && (type.startsWith("image/") || type.startsWith("video/") ||  type.startsWith("application/pdf") )) {
            var fileExtension = Objects.requireNonNull(file.getOriginalFilename()).substring(file.getOriginalFilename().indexOf("."));
            var fileUniqName = UUID.randomUUID() + fileExtension;
            var newAttach = new CreateAttachment();
            newAttach.setFileName(fileUniqName);
            newAttach.setType(type);
            fileStorageService.saveFile(file, fileUniqName);
            attachmentsDBService.createAttachment(newAttach);
            return ResponseEntity.ok(new ResponseWithMessage("file.uploaded.successfully"));
        } else {
            throw new NotSupportedException(type + " file not supported");
        }
    }


    @GetMapping("get-all")
    public ResponseEntity<?> getAll(@RequestParam Optional<Integer> page) {
        var attachments = attachmentsDBService.getAttachmentsPerPage(page);
        var result = utilityFunctionsService.getPageDetail(attachments);
        result.put("data",attachments.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("get-one")
    public ResponseEntity<?> getOne(@RequestParam UUID attachment_id) {
        var attachments = attachmentsDBService.getAttachmentByIdNotDeleted(attachment_id);

        return ResponseEntity.ok(attachments);
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateAttribute(@RequestParam UUID attachment_id, @RequestBody Map<String,Object> attribute) {
        attachmentsDBService.updateAttachmentAttribute(attachment_id, attribute);
        return ResponseEntity.ok(new ResponseWithMessage("file.updated.successfully"));
    }

    @PutMapping("/move-to-trash")
    public ResponseEntity<?> moveAttachmentToTrash(@RequestParam UUID attachment_id) throws IOException {
        var attachment = attachmentsDBService.getAttachmentByIdNotDeleted(attachment_id);
        fileStorageService.moveFileToTrash(attachment.getFile_name());
        attachmentsDBService.moveAttachmentToTrash(attachment_id);
        return ResponseEntity.ok(new ResponseWithMessage("file.moved.to.trash.successfully"));
    }

    @PutMapping("/restore-from-trash")
    public ResponseEntity<?> restoreAttachmentFromTrash(@RequestParam UUID attachment_id) throws IOException {
        var attachment = attachmentsDBService.getAttachmentById(attachment_id);
        fileStorageService.restoreFileFromTrash(attachment.getFile_name());
        attachmentsDBService.restoreAttachmentFromTrash(attachment_id);
        return ResponseEntity.ok(new ResponseWithMessage("file.restore.from.trash.successfully"));
    }

    @DeleteMapping("/delete_from_trash")
    public ResponseEntity<?> deleteAttachmentFromTrash(@RequestParam UUID attachment_id) throws IOException {
        var attachment = attachmentsDBService.getAttachmentById(attachment_id);
        fileStorageService.deleteFileFromTrash(attachment.getFile_name());
        attachmentsDBService.deleteAttachmentFromTrash(attachment_id);
        return ResponseEntity.ok(new ResponseWithMessage("file.deleted.from.trash.successfully"));
    }
    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteAttachment(@RequestParam UUID attachment_id) throws IOException {
        var attachment = attachmentsDBService.getAttachmentById(attachment_id);
        fileStorageService.deleteFileFromUploads(attachment.getFile_name());
        attachmentsDBService.deleteAttachment(attachment_id);
        return ResponseEntity.ok(new ResponseWithMessage("file.deleted.successfully"));
    }
}
