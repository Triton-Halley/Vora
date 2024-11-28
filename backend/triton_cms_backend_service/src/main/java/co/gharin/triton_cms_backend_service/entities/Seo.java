package co.gharin.triton_cms_backend_service.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Entity
@Table(name = "seo")
@AllArgsConstructor
@NoArgsConstructor
public class Seo {

    @Id
    @Column(name = "id")
    private UUID id;


//    meta data

    // open graph

}
