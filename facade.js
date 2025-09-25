// Subsistemas
class CPU {
  freeze() { console.log("CPU congelada"); }
  jump(pos) { console.log(`CPU salta a ${pos}`); }
  execute() { console.log("CPU ejecutando"); }
}

class Memory {
  load(pos, data) { console.log(`Cargando ${data} en memoria @${pos}`); }
}

class HardDrive {
  read(lba, size) { return `Datos desde ${lba} (${size} bytes)`; }
}

// Fachada
class ComputerFacade {
  constructor() {
    this.cpu = new CPU();
    this.memory = new Memory();
    this.hd = new HardDrive();
  }

  start() {
    console.log("Iniciando computadora...");
    this.cpu.freeze();
    const data = this.hd.read(0, 1024);
    this.memory.load(0, data);
    this.cpu.jump(0);
    this.cpu.execute();
    console.log("Computadora lista!");
  }
}

// Uso
const pc = new ComputerFacade();
pc.start(); // Cliente solo llama a un método sencillo
