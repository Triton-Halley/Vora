package co.gharin.triton_cms_backend_service.exceptions;

public class LoginUserCanNotDeleteHimSelfException extends RuntimeException {

    public LoginUserCanNotDeleteHimSelfException(String message) {
        super(message);
    }
}
