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

@Table(name = "stocks")
@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Stocks {


    @Id
    @Column(name = "id")
    private UUID id;

    @Column(name = "stock_name")
    private String stock_name;

    @Column(name = "stock_value")
    private int stock_value;

    @Column(name = "created_date")
    private long created_date;

    @Column(name = "updated_date")
    private long updated_date;

    @Column(name = "deleted")
    @JsonIgnore
    private int deleted;
}
