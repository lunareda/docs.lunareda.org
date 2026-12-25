// Counts how long `out` is high, for every value of `duty`.
`timescale 1ns / 1ps
module tb_pwm;
    reg        clk = 1'b0;
    reg        rst_n = 1'b0;
    reg  [3:0] duty = 4'd0;
    wire       out;
    integer    value;
    integer    high;

    pwm dut (
        .clk  (clk),
        .rst_n(rst_n),
        .duty (duty),
        .out  (out)
    );

    always #10 clk = ~clk;

    initial begin
        repeat (2) @(negedge clk);
        rst_n = 1'b1;
        for (value = 0; value < 16; value = value + 1) begin
            duty = value[3:0];
            repeat (32) @(negedge clk);  // let the new duty take effect
            high = 0;
            repeat (16) begin
                @(negedge clk);
                if (out) high = high + 1;
            end
            if (high != value) $error("duty %0d gives %0d high periods", value, high);
        end
        $display("all 16 duty values are right");
        $finish;
    end
endmodule
