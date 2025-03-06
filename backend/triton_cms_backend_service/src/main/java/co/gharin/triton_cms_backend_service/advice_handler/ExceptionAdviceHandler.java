package co.gharin.triton_cms_backend_service.advice_handler;

import co.gharin.triton_cms_backend_service.exceptions.*;
import co.gharin.triton_cms_backend_service.jwt.AuthEntryPointJwt;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.ObjectError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.io.FileNotFoundException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@RestControllerAdvice
@Slf4j
public class ExceptionAdviceHandler {
    private static final Logger logger = LoggerFactory.getLogger(ExceptionAdviceHandler.class);
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidationException(MethodArgumentNotValidException ex) {
        // extract validation errors from the exception
        List<ObjectError> errors = ex.getBindingResult().getAllErrors();
        // create a error response
        String errorMessage = errors.stream()
                .map(ObjectError::getDefaultMessage)
                .collect(Collectors.joining(", "));

        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",400);
        errorBody.put("message",errorMessage);
        logger.error("cause : handleValidationException" + "message : "+errorMessage);
        return ResponseEntity.badRequest().body(errorBody);
    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<?> userNotFoundException(UserNotFoundException ex){

        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",400);
        errorBody.put("message",ex.getMessage());

        return ResponseEntity.badRequest().body(errorBody);
    }
    @ExceptionHandler(CategoryNotFoundException.class)
    public ResponseEntity<?> categoryNotFoundException(CategoryNotFoundException ex){

        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",404);
        errorBody.put("message",ex.getMessage());

        return new ResponseEntity<>(errorBody, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(NoSuchElementException.class)
    public ResponseEntity<?> noSuchElementException(NoSuchElementException ex){

        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",404);
        errorBody.put("message","Not Found");

        return new ResponseEntity<>(errorBody, HttpStatus.NOT_FOUND);
    }
    @ExceptionHandler(DuplicateCategoryException.class)
    public ResponseEntity<?> duplicateCategoryException(DuplicateCategoryException ex){

        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",400);
        errorBody.put("message",ex.getMessage());

        return new ResponseEntity<>(errorBody, HttpStatus.BAD_REQUEST);
    }
    @ExceptionHandler(DuplicateUserException.class)
    public ResponseEntity<?> duplicateUserException(DuplicateUserException ex){

        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",400);
        errorBody.put("message",ex.getMessage());

        return new ResponseEntity<>(errorBody, HttpStatus.BAD_REQUEST);
    }
    @ExceptionHandler(FileNotFoundException.class)
    public ResponseEntity<?> fileNotFoundException(FileNotFoundException ex){

        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",404);
        errorBody.put("message",ex.getMessage());

        return new ResponseEntity<>(errorBody, HttpStatus.NOT_FOUND);
    }
    @ExceptionHandler(LoginUserCanNotDeleteHimSelfException.class)
    public ResponseEntity<?> LoginUserCanNotDeleteHimSelfException(LoginUserCanNotDeleteHimSelfException ex){
        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",400);
        errorBody.put("message",ex.getMessage());

        return new ResponseEntity<>(errorBody, HttpStatus.BAD_REQUEST);
    }
    @ExceptionHandler(InvalidTokenException.class)
    public ResponseEntity<?> LoginUserCanNotDeleteHimSelfException(InvalidTokenException ex){
        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",401);
        errorBody.put("message",ex.getMessage());

        return new ResponseEntity<>(errorBody, HttpStatus.UNAUTHORIZED);
    }



    @ExceptionHandler
    public ResponseEntity<?> handleException(Exception ex){
        Map<String,Object> errorBody = new HashMap<>();
        errorBody.put("status",500);
        errorBody.put("message","Something Wrong on Server Side Please Contact to Administrator");
        logger.error("error cause :" +ex.getMessage());
        logger.error("error cause :" +ex.getMessage());
        return ResponseEntity.internalServerError().body(errorBody);
    }


}
