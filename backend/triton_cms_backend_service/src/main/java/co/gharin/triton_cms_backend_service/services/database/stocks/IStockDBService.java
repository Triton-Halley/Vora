package co.gharin.triton_cms_backend_service.services.database.stocks;


import co.gharin.triton_cms_backend_service.dto.requests.CreateStockRequest;
import co.gharin.triton_cms_backend_service.entities.Stocks;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;

public interface IStockDBService {

    Stocks create_stock(CreateStockRequest stockRequest);

    Page<Stocks> get_stocks_perPage(Optional<Integer> page , Optional<Integer> length);

    List<Stocks> get_all_stocks();

    Stocks get_stock_by_id(String id);

    Stocks update_stock(String id , CreateStockRequest stockRequest);

    void move_stock_to_trash(String id);

    void restore_stock_from_trash(String id);

    void delete_deleted_stock(String id);
}
