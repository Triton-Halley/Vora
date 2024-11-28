package co.gharin.triton_cms_backend_service.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.hypersistence.utils.hibernate.type.json.JsonType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.Type;

import java.util.Map;
import java.util.UUID;

@Entity
@Table(name = "partnership_cooperation_requests")
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class PartnershipCooperationRequest {

    @Id
    @Column(name = "id")
    private UUID id;

    @Type(JsonType.class)
    @Column(name = "application",columnDefinition = "jsonb")
    private Map<String,Object> application;

    @Column(name="update_date")
    private long update_date;

    @Column(name="create_date")
    private long create_date;

    @Column(name="phone")
    private String phone;

    @Column(name="status")
    private Feedback.StatusEnum status;

    @Column(name="response_message")
    private String response_message;

    @Column(name="deleted")
    @JsonIgnore
    private int delete;

}
