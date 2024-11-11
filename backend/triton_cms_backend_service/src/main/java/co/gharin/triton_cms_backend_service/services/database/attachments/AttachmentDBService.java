package co.gharin.triton_cms_backend_service.services.database.attachments;

import co.gharin.triton_cms_backend_service.dto.requests.CreateAttachment;
import co.gharin.triton_cms_backend_service.entities.Attachment;
import co.gharin.triton_cms_backend_service.services.repositories.IAttachmentRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.Map;
import java.util.Optional;

@Service
public class AttachmentDBService implements IAttachmentsDBService {

    private final IAttachmentRepository attachmentRepository;

    private final String staticFileServerUrl;

    public AttachmentDBService(IAttachmentRepository attachmentRepository, @Value("${static_webserver_url}") String staticFileServerUrl) {
        this.attachmentRepository = attachmentRepository;

        this.staticFileServerUrl = staticFileServerUrl;
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Attachment createAttachment(CreateAttachment attachment) {
        Attachment newAttachment = new Attachment();

        if (attachment.getFileAttribute() != null) {
            newAttachment.setAttribute(attachment.getFileAttribute());
        }

        newAttachment.setFile_name(attachment.getFileName());
        newAttachment.setType(attachment.getType());
        newAttachment.setUrl(staticFileServerUrl + attachment.getFileName());
        newAttachment.setCreate_date(new Date().getTime());
        newAttachment.setUpdate_date(new Date().getTime());

        return attachmentRepository.save(newAttachment);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Attachment getAttachmentByIdNotDeleted(int attachment_id) {
        return attachmentRepository.findByIdNotDeleted(attachment_id).orElseThrow();
    }
    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Attachment getAttachmentById(int attachment_id) {
        return attachmentRepository.findById(attachment_id).orElseThrow();
    }

    @Override
    public Optional<Attachment> getAttachmentByIdOptional(int attachment_id) {
        return attachmentRepository.findByIdNotDeleted(attachment_id);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Page<Attachment> getAttachmentsPerPage(Optional<Integer> page) {
        return attachmentRepository.findAllNotDeletedPageable(PageRequest.of(page.orElse(0), 8));
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Attachment updateAttachmentAttribute(int attachment_id, Map<String,Object> updatedAttribute) {
        var attachment = attachmentRepository.findByIdNotDeleted(attachment_id).orElseThrow();
        attachment.setAttribute(updatedAttribute);
        return attachmentRepository.save(attachment);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Attachment moveAttachmentToTrash(int attachment_id) {
        var old_attachment = attachmentRepository.findByIdNotDeleted(attachment_id).orElseThrow();
        old_attachment.setDeleted(1);
        old_attachment.setUpdate_date(new Date().getTime());
        old_attachment.setUrl(staticFileServerUrl + "trash/" + old_attachment.getFile_name());
        return attachmentRepository.save(old_attachment);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Attachment restoreAttachmentFromTrash(int attachment_id) {
        var old_attachment = attachmentRepository.findById(attachment_id).orElseThrow();
        old_attachment.setDeleted(0);
        old_attachment.setUpdate_date(new Date().getTime());
        old_attachment.setUrl(staticFileServerUrl + old_attachment.getFile_name());
        return attachmentRepository.save(old_attachment);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Attachment deleteAttachmentFromTrash(int attachment_id) {
        attachmentRepository.unlinkAttachmentFromArticle(attachment_id);
        var deleted_attachment = attachmentRepository.findByIdDeleted(attachment_id).orElseThrow();
        attachmentRepository.delete(deleted_attachment);
        return deleted_attachment;
    }

    @Override
    public Attachment deleteAttachment(int attachment_id) {
        var attachment = attachmentRepository.findById(attachment_id).orElseThrow();
        attachmentRepository.delete(attachment);
        return attachment;
    }

}
