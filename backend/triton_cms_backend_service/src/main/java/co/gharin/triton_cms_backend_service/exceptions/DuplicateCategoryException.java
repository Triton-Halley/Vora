package co.gharin.triton_cms_backend_service.exceptions;

public class DuplicateCategoryException extends RuntimeException{
    public DuplicateCategoryException(String message) {
        super(message);
    }
}
