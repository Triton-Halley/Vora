package co.gharin.triton_cms_backend_service.services.database.feedback;

import co.gharin.triton_cms_backend_service.dto.requests.CreateFeedbackRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateFeedbackStatusRequest;
import co.gharin.triton_cms_backend_service.entities.Feedback;
import co.gharin.triton_cms_backend_service.services.database.attachments.IAttachmentsDBService;
import co.gharin.triton_cms_backend_service.services.repositories.IFeedbackRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.Optional;
import java.util.UUID;

@Service
public class FeedbackDBService implements IFeedbackDBService {

    private final IFeedbackRepository feedbackRepository;

    private final IAttachmentsDBService attachmentsDBService;

    public FeedbackDBService(IFeedbackRepository repository, IAttachmentsDBService attachmentsDBService) {
        this.feedbackRepository = repository;
        this.attachmentsDBService = attachmentsDBService;
    }


    @Override
    public Feedback create_feedback(CreateFeedbackRequest feedbackRequest) {
            var attachment = attachmentsDBService.getAttachmentByIdOptional(feedbackRequest.getAttachment_id());
        Feedback new_feedback = Feedback.builder()
                .id(UUID.randomUUID().toString())
                .firstname(feedbackRequest.getFirstname())
                .lastname(feedbackRequest.getLastname())
                .phone(feedbackRequest.getPhone())
                .message(feedbackRequest.getMessage())
                .email(feedbackRequest.getEmail())
                .attachment(attachment.orElse(null))
                .created_date(new Date().getTime())
                .updated_date(new Date().getTime())
                .status(Feedback.StatusEnum.pending)
                .feedback_response("")
                .delete(0)
                .build();
        return feedbackRepository.save(new_feedback);
    }

    @Override
    public Page<Feedback> get_feedback_perpage(Optional<Integer> page, Optional<Integer> length) {
        return feedbackRepository.getNotDeletedFeedbacksPerpage(PageRequest.of(page.orElse(0), length.orElse(8)));
    }

    @Override
    public Feedback get_one_feedback(String id) {
        return feedbackRepository.getNotDeletedFeedbackById(id).orElseThrow();
    }


    @Override
    public void move_feedback_to_trash(String id) {
        var old_feedback = feedbackRepository.getNotDeletedFeedbackById(id).orElseThrow();
        old_feedback.setDelete(1);
        old_feedback.setUpdated_date(new Date().getTime());
        feedbackRepository.save(old_feedback);
    }

    @Override
    public void restore_from_trash(String id) {
        var old_feedback = feedbackRepository.getDeletedFeedbackById(id).orElseThrow();
        old_feedback.setDelete(0);
        old_feedback.setUpdated_date(new Date().getTime());
        feedbackRepository.save(old_feedback);
    }

    @Override
    public void delete_feedback(String id) {
        var old_feedback = feedbackRepository.getDeletedFeedbackById(id).orElseThrow();
        feedbackRepository.delete(old_feedback);
    }

    @Override
    public void update_feedback_status(UpdateFeedbackStatusRequest updateFeedbackStatusRequest) {
        var old_feedback = feedbackRepository.getNotDeletedFeedbackById(updateFeedbackStatusRequest.getId()).orElseThrow();
        old_feedback.setStatus(Feedback.StatusEnum.valueOf(updateFeedbackStatusRequest.getStatus()));
        old_feedback.setFeedback_response(updateFeedbackStatusRequest.getFeedback_response());

        feedbackRepository.save(old_feedback);
    }
}
