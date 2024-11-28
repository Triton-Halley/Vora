package co.gharin.triton_cms_backend_service.services.database.feedback;

import co.gharin.triton_cms_backend_service.dto.requests.CreateFeedbackRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateFeedbackStatusRequest;
import co.gharin.triton_cms_backend_service.entities.Feedback;
import org.springframework.data.domain.Page;

import java.util.Optional;
import java.util.UUID;

public interface IFeedbackDBService {

    Feedback create_feedback(CreateFeedbackRequest feedbackRequest);

    Page<Feedback> get_feedback_perpage(Optional<Integer> page , Optional<Integer> length);

    Feedback get_one_feedback(UUID id);

    void move_feedback_to_trash(UUID id);

    void restore_from_trash(UUID id);

    void delete_feedback(UUID id);

    void update_feedback_status(UpdateFeedbackStatusRequest updateFeedbackStatusRequest);


}
