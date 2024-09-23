package co.gharin.triton_cms_backend_service.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.hypersistence.utils.hibernate.type.json.JsonType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.Type;

import java.util.Map;

@Data
@Entity
@Table(name = "attachments")
@AllArgsConstructor
@NoArgsConstructor
public class Attachment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;

    @Column(name = "file_name")
    private String file_name;

    @Column(name = "url")
    private String url;

    @Column(name = "type")
    private String type;

    @Type(JsonType.class)
    @Column(name = "attributes",columnDefinition = "jsonb")
    private Map<String,Object> attribute;

    @Column(name = "update_date")
    private long update_date;

    @Column(name = "create_date")
    private long create_date;

    @Column(name = "deleted")
    @JsonIgnore
    private int deleted;
}
