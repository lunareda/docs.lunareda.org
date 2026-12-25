// Checks the counter. A test that calls $error or $fatal has failed.
`timescale 1ns / 1ps
module tb_counter;
    reg        clk = 1'b0;
    reg        rst_n = 1'b0;
    reg        en = 1'b0;
    wire [7:0] count;

    counter #(.WIDTH(8)) dut (
        .clk  (clk),
        .rst_n(rst_n),
        .en   (en),
        .count(count)
    );

    always #5 clk = ~clk;

    initial begin
        repeat (2) @(negedge clk);
        rst_n = 1'b1;
        en    = 1'b1;
        repeat (10) @(negedge clk);
        if (count !== 8'd10) $error("count is %0d after 10 clocks", count);
        en = 1'b0;
        repeat (3) @(negedge clk);
        if (count !== 8'd10) $error("count changed while it was not enabled");
        $finish;
    end
endmodule
