package co.gharin.triton_cms_backend_service.services.database.stocks;

import co.gharin.triton_cms_backend_service.dto.requests.CreateStockRequest;
import co.gharin.triton_cms_backend_service.entities.Stocks;
import co.gharin.triton_cms_backend_service.services.repositories.IStockRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class StockDBService implements IStockDBService{

    private final IStockRepository stockRepository;

    public StockDBService(IStockRepository stockRepository) {
        this.stockRepository = stockRepository;
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Stocks create_stock(CreateStockRequest stockRequest) {
        var new_stock = Stocks.builder()
                .id(UUID.randomUUID().toString())
                .stock_name(stockRequest.getStock_name())
                .stock_value(stockRequest.getStock_value())
                .created_date(new Date().getTime())
                .updated_date(new Date().getTime())
                .deleted(0)
                .build();


        return stockRepository.save(new_stock);
    }

    @Override
    public Page<Stocks> get_stocks_perPage(Optional<Integer> page, Optional<Integer> length) {
        return stockRepository.getNotDeletedStocksPerpage(PageRequest.of(page.orElse(0),length.orElse(8)));
    }

    @Override
    public List<Stocks> get_all_stocks() {
        return stockRepository.getNotDeletedStocks();
    }

    @Override
    public Stocks get_stock_by_id(String id) {
        return stockRepository.getNotDeletedStocksById(id).orElseThrow();
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Stocks update_stock(String id, CreateStockRequest stockRequest) {
        var old_stock = stockRepository.getNotDeletedStocksById(id).orElseThrow();
        if(stockRequest.getStock_name() !=null){
            old_stock.setStock_name(stockRequest.getStock_name());
        }
        if(stockRequest.getStock_value() != null){
            old_stock.setStock_value(stockRequest.getStock_value());
        }
        old_stock.setUpdated_date(new Date().getTime());
        return stockRepository.save(old_stock);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void move_stock_to_trash(String id) {
        var old_stock = stockRepository.getNotDeletedStocksById(id).orElseThrow();
        old_stock.setUpdated_date(new Date().getTime());
        old_stock.setDeleted(1);
        stockRepository.save(old_stock);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void restore_stock_from_trash(String id) {
        var old_stock = stockRepository.getNotDeletedStocksById(id).orElseThrow();
        old_stock.setUpdated_date(new Date().getTime());
        old_stock.setDeleted(0);
        stockRepository.save(old_stock);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void delete_deleted_stock(String id) {
        var old_stock = stockRepository.getDeletedStocksById(id).orElseThrow();
        stockRepository.delete(old_stock);
    }
}
