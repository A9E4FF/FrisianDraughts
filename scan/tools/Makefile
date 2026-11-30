# Build helper tools against the Scan sources: `make -C tools` (run tools from the scan/ folder).
SRC = ../src
OBJS = $(filter-out $(SRC)/main.cpp, $(wildcard $(SRC)/*.cpp))
CXXF = -std=c++14 -fno-rtti -O2 -mpopcnt -pthread -I$(SRC)
all: difftest bookdump
difftest: difftest.cpp $(OBJS)
	g++ $(CXXF) -o $@ $^
bookdump: bookdump.cpp $(OBJS)
	g++ $(CXXF) -o $@ $^
clean:
	rm -f difftest bookdump
