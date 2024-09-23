package co.gharin.triton_cms_backend_service.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@Table(name = "seo")
@AllArgsConstructor
@NoArgsConstructor
public class Seo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;


//    meta data

    // open graph

}
