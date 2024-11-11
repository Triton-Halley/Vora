package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.services.database.stocks.IStockDBService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/interface/stocks")
public class StockInterfaceController {


    private final IStockDBService stockDBService;

    public StockInterfaceController(IStockDBService stockDBService) {
        this.stockDBService = stockDBService;
    }


    @GetMapping("/get_all")
    public ResponseEntity<?> get_all_stocks(){
        var stocks = stockDBService.get_all_stocks();
        return ResponseEntity.ok(stocks);
    }
}
