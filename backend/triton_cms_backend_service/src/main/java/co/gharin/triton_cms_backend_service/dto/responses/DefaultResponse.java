package co.gharin.triton_cms_backend_service.dto.responses;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class DefaultResponse {

    private Object data;

    public DefaultResponse(Object data){
        this.setData(data);
    }
}
