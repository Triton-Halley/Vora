package co.gharin.triton_cms_backend_service.services.database.contactus;

import co.gharin.triton_cms_backend_service.dto.requests.PostContactUsMessageRequest;
import co.gharin.triton_cms_backend_service.entities.Contactus;
import co.gharin.triton_cms_backend_service.services.repositories.IContactusRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.Optional;
import java.util.UUID;

@Service
public class ContactusDatabaseService implements IContactusDatabaseService{

    private final IContactusRepository contactusRepository;

    public ContactusDatabaseService(IContactusRepository contactusRepository) {
        this.contactusRepository = contactusRepository;
    }


    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Page<Contactus> getContactusFormPerpage(Optional<Integer> page, Optional<Integer> length) {
        return contactusRepository.findAll(PageRequest.of(page.orElse(0),length.orElse(8)));
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Contactus createContactusFormMessage(PostContactUsMessageRequest contactus_data) {
        Contactus new_contactus = Contactus.builder()
                .id(UUID.randomUUID())
                .name(contactus_data.getName())
                .email(contactus_data.getEmail())
                .phoneNumber(contactus_data.getPhoneNumber())
                .subject(contactus_data.getSubject())
                .message(contactus_data.getMessage())
                .deleted(0)
                .created_date(new Date().getTime())
                .updated_date(new Date().getTime())
                .build();
        return contactusRepository.save(new_contactus);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void moveContactusToTrash(UUID contactus_id) {
        var old_contactus = contactusRepository.findById(contactus_id).orElseThrow();
        old_contactus.setDeleted(1);
        old_contactus.setUpdated_date(new Date().getTime());
        contactusRepository.save(old_contactus);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void restoreContactusFromTrash(UUID contactus_id) {
        var old_contactus = contactusRepository.findById(contactus_id).orElseThrow();
        old_contactus.setDeleted(0);
        old_contactus.setUpdated_date(new Date().getTime());
        contactusRepository.save(old_contactus);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void deleteContactus(UUID contactus_id) {
        var old_contactus = contactusRepository.findContactusByIdAndDeleted(contactus_id).orElseThrow();
        contactusRepository.delete(old_contactus);
    }

    @Override
    public Contactus getContactusByIdNotDeleted(UUID id) {
        return contactusRepository.findContactusByIdAndNotDeleted(id).orElseThrow();
    }
}
