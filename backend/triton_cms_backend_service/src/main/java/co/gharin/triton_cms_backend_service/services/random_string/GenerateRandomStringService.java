package co.gharin.triton_cms_backend_service.services.random_string;

import org.springframework.stereotype.Service;

import java.security.SecureRandom;

@Service
public class GenerateRandomStringService implements IGenerateRandomStringService{
    private static final String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    private static final SecureRandom RANDOM = new SecureRandom();
    @Override
    public String generate(int length) {
        StringBuilder result = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            result.append(CHARACTERS.charAt(RANDOM.nextInt(CHARACTERS.length())));
        }
        return result.toString();
    }
}
