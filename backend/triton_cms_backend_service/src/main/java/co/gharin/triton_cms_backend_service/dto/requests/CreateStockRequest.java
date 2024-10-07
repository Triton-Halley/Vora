package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateStockRequest {

    @NotNull(message = "stock_name field must not be null")
    @NotBlank(message = "stock_name field must not be empty")
    private String stock_name;


    @NotNull(message = "stock_value field must not be null")
    @NotBlank(message = "stock_value field must not be empty")
    private Integer stock_value;
}
