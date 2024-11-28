package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.CreateStockRequest;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessageAndData;
import co.gharin.triton_cms_backend_service.services.database.stocks.IStockDBService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/stocks/")
public class StocksStaffController {

    private final IStockDBService stockDBService;

    private final IUtilityFunctionsService utilityFunctionsService;
    public StocksStaffController(IStockDBService stockDBService, IUtilityFunctionsService utilityFunctionsService) {
        this.stockDBService = stockDBService;
        this.utilityFunctionsService = utilityFunctionsService;
    }



    @PostMapping("/create")
    public ResponseEntity<ResponseWithMessageAndData> create (@Valid @RequestBody CreateStockRequest stockRequest){
        var stock = stockDBService.create_stock(stockRequest);
        return ResponseEntity.ok(new ResponseWithMessageAndData("Stock.successfully.created",stock));
    }

    @GetMapping("/get_all")
    public ResponseEntity<?> get_all_perpage(@RequestParam(required = false)Optional<Integer> page , @RequestParam(required = false)Optional<Integer> length){
        var stocks = stockDBService.get_stocks_perPage(page,length);
        var result = utilityFunctionsService.getPageDetail(stocks);
        result.put("data",stocks.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/get_one")
    public ResponseEntity<?> get_one(@RequestParam(required = true) UUID id){
        var stock = stockDBService.get_stock_by_id(id);
        return ResponseEntity.ok(stock);
    }


    @PutMapping("/update")
    public ResponseEntity<?> update_stock(@RequestParam(required = true) UUID id , @RequestBody CreateStockRequest stockRequest){
        var stock = stockDBService.update_stock(id,stockRequest);
        return ResponseEntity.ok(new ResponseWithMessageAndData("stock.successfully.updated",stock));
    }


    @PutMapping("/move_to_trash")
    public ResponseEntity<?> move_stock_to_trash(@RequestParam UUID id){
        stockDBService.move_stock_to_trash(id);
        return ResponseEntity.ok(new ResponseWithMessage("stock.moved.to.trash"));
    }

    @PutMapping("/restore_from_trash")
    public ResponseEntity<?> restore_stock_from_trash(@RequestParam UUID id){
        stockDBService.restore_stock_from_trash(id);
        return ResponseEntity.ok(new ResponseWithMessage("stock.restored.from.trash"));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<?> delete_stock_from_trash(@RequestParam UUID id){
        stockDBService.delete_deleted_stock(id);
        return ResponseEntity.ok(new ResponseWithMessage("stocked.deleted.from.trash"));
    }

}
