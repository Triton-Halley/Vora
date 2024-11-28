package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.Stocks;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface IStockRepository extends JpaRepository<Stocks, UUID> {

    @Query("select s from Stocks s where s.deleted!=1")
    Page<Stocks> getNotDeletedStocksPerpage(Pageable pageable);

    @Query("select s from Stocks s where s.deleted!=1")
    List<Stocks> getNotDeletedStocks();

    @Query("select s from Stocks s where s.id=:id and s.deleted!=1")
    Optional<Stocks> getNotDeletedStocksById(UUID id);

    @Query("select s from Stocks s where s.id=:id and s.deleted=1")
    Optional<Stocks> getDeletedStocksById(UUID id);
}
