package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdateCommentRequest {

//    private String username;
//
//    @Email
//    private String email;
//
//    private String comment;

    @Max(value = 1 ,message = "the status value is upper than maximum , max is 1 ")
    @Min(value = 0 ,message = "the status value is lower than Minimum , min is 0 ")
    private Integer status;

//    @Min(value = 1 ,message = "the article id  value is lower than Minimum , min is 1 ")
//    private Integer article_id;

}
