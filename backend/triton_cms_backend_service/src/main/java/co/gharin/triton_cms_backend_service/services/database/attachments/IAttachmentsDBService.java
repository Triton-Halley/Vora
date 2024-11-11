package co.gharin.triton_cms_backend_service.services.database.attachments;

import co.gharin.triton_cms_backend_service.dto.requests.CreateAttachment;
import co.gharin.triton_cms_backend_service.dto.requests.CreateAttribute;
import co.gharin.triton_cms_backend_service.entities.Attachment;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface IAttachmentsDBService {

    Attachment createAttachment(CreateAttachment attachment);

    Attachment getAttachmentByIdNotDeleted(int attachment_id);
    Attachment getAttachmentById(int attachment_id);
    Optional<Attachment> getAttachmentByIdOptional(int attachment_id);

    Page<Attachment> getAttachmentsPerPage(Optional<Integer> page);

    Attachment updateAttachmentAttribute(int attachment_id , Map<String,Object> attribute);

    Attachment moveAttachmentToTrash(int attachment_id);

    Attachment restoreAttachmentFromTrash(int attachment_id);

    Attachment deleteAttachmentFromTrash(int attachment_id);

    Attachment deleteAttachment(int attachment_id);
}
