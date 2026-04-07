// 🔹 Initialize Tabulator Table
var table = new Tabulator("#ticket-table", {
    layout: "fitColumns",
    height: "400px",

    ajaxURL: "data/tickets.json",
    ajaxContentType: "json",

    // ✅ Extract actual data
    ajaxResponse: function (url, params, response) {
        return response.results[0].items;
    },

    columns: [
        {
            title: "Ticket Number",
            field: "ticket_number",
            width: 150
        },
        {
            title: "Member Email",
            field: "member_email",
            width: 220
        },
        {
            title: "Request Date",
            field: "request_date",
            width: 140,
            hozAlign: "center"
        },
        {
            title: "Description",
            field: "description",
            widthGrow: 2,
            formatter: "html"
        },
        {
            title: "Status",
            field: "request_status",
            hozAlign: "center",


            formatter: function(cell) {
                let value = cell.getValue();

                if (value === "OPEN") {
                    return "<span style='color:orange;font-size:14px;'>●</span>";
                } 
                else if (value === "CLOSED") {
                    return "<span style='color:green;font-size:14px;'>✔</span>";
                } 
                else {
                    return value;
                }
            }
        },
        {
            title: "Closed Date",
            field: "closed_at",
            width: 150,
            hozAlign: "center",
            formatter: function(cell){
                let val = cell.getValue();
                return val ? val : "-";
            }
        },

        // 🔥 Optional: Action column (like "Deactivate" in screenshot)
/*        {
            title: "Actions",
            hozAlign: "center",
            formatter: function() {
                return "<button class='action-btn'>View</button>";
            },
            width: 120
        }*/
    ]
});