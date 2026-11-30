# Build the differential tester against the Scan sources (run `make -C tools`).
SRC = ../src
OBJS = $(filter-out $(SRC)/main.cpp, $(wildcard $(SRC)/*.cpp))
difftest: difftest.cpp $(OBJS)
	g++ -std=c++14 -fno-rtti -O2 -mpopcnt -pthread -I$(SRC) -o $@ $^
clean:
	rm -f difftest
