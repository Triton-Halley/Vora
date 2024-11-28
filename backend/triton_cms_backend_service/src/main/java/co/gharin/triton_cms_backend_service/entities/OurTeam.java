package co.gharin.triton_cms_backend_service.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Table(name = "our_team")
@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OurTeam {

    @Id
    @Column(name = "id")
    private UUID id;

    @Column(name = "name")
    private String name;

    @OneToOne
    @JoinColumn(name = "role_id")
    private OurTeamRole role;

    @Column(name = "description")
    private String description;

    @JoinColumn(name = "attachment_id")
    @OneToOne(cascade = CascadeType.REMOVE)
    private Attachment attachment;

    @Column(name = "created_date")
    private long created_date;

    @Column(name = "updated_date")
    private long updated_date;

    @Column(name = "deleted")
    @JsonIgnore
    private int deleted;
}
