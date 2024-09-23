package co.gharin.triton_cms_backend_service.services.mail;

public interface IMailService {

    void sendEmail(String email, String subject , String message);

}
