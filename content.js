function highlightRows() {
    const rows = document.querySelectorAll('.table-row.l-flex.l-center');
    
    rows.forEach(row => {
        const quantityCell = row.querySelector('.wl-col-quantity');
        if (!quantityCell) return;
        
        const editableDivs = quantityCell.querySelectorAll('.wl-hover-editable');
        if (editableDivs.length < 2) return;
        
        const wantDiv = editableDivs[0];
        const wantText = wantDiv.textContent.trim();
        const wantMatch = wantText.match(/Want:\s*(\d+)/);
        
        const haveDiv = editableDivs[1];
        const haveText = haveDiv.textContent.trim();
        
        if (haveText.includes('-')) return;
        
        const haveMatch = haveText.match(/Have:\s*(\d+)/);
        
        if (wantMatch && haveMatch) {
            const wantQty = parseInt(wantMatch[1]);
            const haveQty = parseInt(haveMatch[1]);
            
            if (haveQty >= wantQty) {
                row.style.backgroundColor = '#d4f1d4';
            } else {
                row.style.backgroundColor = '#ffd4a3';
            }
        }
    });
}

highlightRows();

const observer = new MutationObserver(function(mutations) {
    highlightRows();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});