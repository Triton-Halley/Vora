package co.gharin.triton_cms_backend_service.services.database.attachments;

import co.gharin.triton_cms_backend_service.dto.requests.CreateAttachment;
import co.gharin.triton_cms_backend_service.dto.requests.CreateAttribute;
import co.gharin.triton_cms_backend_service.entities.Attachment;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

public interface IAttachmentsDBService {

    Attachment createAttachment(CreateAttachment attachment);

    Attachment getAttachmentByIdNotDeleted(UUID attachment_id);
    Attachment getAttachmentById(UUID attachment_id);
    Optional<Attachment> getAttachmentByIdOptional(UUID attachment_id);

    Page<Attachment> getAttachmentsPerPage(Optional<Integer> page);

    Attachment updateAttachmentAttribute(UUID attachment_id , Map<String,Object> attribute);

    Attachment moveAttachmentToTrash(UUID attachment_id);

    Attachment restoreAttachmentFromTrash(UUID attachment_id);

    Attachment deleteAttachmentFromTrash(UUID attachment_id);

    Attachment deleteAttachment(UUID attachment_id);
}
