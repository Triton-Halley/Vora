package co.gharin.triton_cms_backend_service.entities;
import com.fasterxml.jackson.annotation.JsonIgnore;
import io.hypersistence.utils.hibernate.type.json.JsonBinaryType;
import io.hypersistence.utils.hibernate.type.json.JsonType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.Type;
import org.hibernate.type.SqlTypes;

import java.util.List;
import java.util.Map;
import java.util.Objects;

@Data
@Entity
@Table(name = "articles")
@AllArgsConstructor
@NoArgsConstructor
public class Article {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;

    @Column(name = "title")
    private String title;

    @OneToOne
    @JoinColumn(name = "cover_image_id")
    private Attachment coverImage;

    @ManyToOne
    @JoinColumn(name = "author_id")
    private User author;

    @OneToOne
    @JoinColumn(name = "category_id")
    private Category category;

    @Column(name = "status")
    private int status ;

    @Column(name = "reading_time")
    private int readingTime;

    @Type(JsonType.class)
    @Column(name = "content" , columnDefinition = "jsonb")
    private List<Map<String,Object>> content;

    @Type(JsonType.class)
    @Column(name = "metatags" , columnDefinition="jsonb")
    private Map<String,Object> metatags;

    @Column(name = "tags")
    private String tags;

    @Column(name = "update_date")
    private long update_date;

    @Column(name = "create_date")
    private long create_date;

    @Column(name = "deleted")
    @JsonIgnore
    private int deleted;

    @OneToMany
    @JoinColumn(name = "article_id")
    @JsonIgnore
    private List<Comment> comments;

    @Column(name = "summery")
    private String summery;
}
