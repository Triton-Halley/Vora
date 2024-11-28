package co.gharin.triton_cms_backend_service.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Entity
@Table(name = "our_team_roles")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OurTeamRole {


    @Id
    @Column(name = "id")
    private UUID id;

    @Column(name = "name")
    private String name;

    @Column(name = "update_date")
    private long update_date;

    @Column(name = "create_date")
    private long create_date;

    @JsonIgnore
    @Column(name = "deleted")
    private int deleted;
}
