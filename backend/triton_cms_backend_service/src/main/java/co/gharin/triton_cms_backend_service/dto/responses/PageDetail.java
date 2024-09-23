package co.gharin.triton_cms_backend_service.dto.responses;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PageDetail {
    private int currentPage;

    private int totalPages;

    private long totalItems ;

    private int pageLength;

    private boolean hasNext;

    private boolean hasPrevious;

    private Integer nextPage;

    private Integer previousPage;

    public PageDetail(int currentPage, int totalPages, long totalItems, int pageLength, boolean hasNext, boolean hasPrevious) {
        this.currentPage = currentPage;
        this.totalPages = totalPages;
        this.totalItems = totalItems;
        this.pageLength = pageLength;
        this.hasNext = hasNext;
        this.hasPrevious = hasPrevious;
        this.previousPage = hasPrevious ? currentPage -1 : null;
        this.nextPage = hasNext ? currentPage +1 : null;
    }
}
