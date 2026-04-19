import { TransferenciaService } from "../../../src/domain/service/TransferenciaService";
import { CuentaRepository } from "../../../src/domain/repository/CuentaRepository";
import { TransferenciaRepository } from "../../../src/domain/repository/TransferenciaRepository";
import { Cuenta } from "../../../src/domain/entity/Cuenta";
import { Usuario } from "../../../src/domain/entity/Usuario";

// Mocks de los repositorios
const mockCuentaRepository: jest.Mocked<CuentaRepository> = {
  buscarPorNumero: jest.fn(),
  buscarPorTitular: jest.fn(),
  guardar: jest.fn(),
  eliminar: jest.fn(),
  listarTodos: jest.fn(),
};

const mockTransferenciaRepository: jest.Mocked<TransferenciaRepository> = {
  buscarPorId: jest.fn(),
  buscarPorCuenta: jest.fn(),
  guardar: jest.fn(),
  listarTodos: jest.fn(),
};

describe("Servicio: TransferenciaService", () => {
  let service: TransferenciaService;
  let cuentaOrigen: Cuenta;
  let cuentaDestino: Cuenta;
  let titular1: Usuario;
  let titular2: Usuario;

  beforeEach(() => {
    jest.clearAllMocks();

    titular1 = new Usuario("Usuario 1", "usuario1@test.com");
    titular2 = new Usuario("Usuario 2", "usuario2@test.com");
    cuentaOrigen = new Cuenta(titular1, "CTA12345678", 1000);
    cuentaDestino = new Cuenta(titular2, "CTA87654321", 500);

    service = new TransferenciaService(
      mockCuentaRepository,
      mockTransferenciaRepository,
    );
  });

  describe("transferir", () => {
    it("debería realizar una transferencia exitosa", async () => {
      // Configurar mocks
      mockCuentaRepository.buscarPorNumero
        .mockResolvedValueOnce(cuentaOrigen)
        .mockResolvedValueOnce(cuentaDestino);
      mockCuentaRepository.guardar.mockResolvedValue(undefined as any);
      mockTransferenciaRepository.guardar.mockResolvedValue(undefined as any);

      const resultado = await service.transferir(
        "CTA12345678",
        "CTA87654321",
        200,
        "Test transferencia",
      );

      expect(resultado).toBeDefined();
      expect(resultado.monto.valor).toBe(200);
      expect(resultado.estado).toBe("completada");
      expect(mockCuentaRepository.guardar).toHaveBeenCalledTimes(2);
      expect(mockTransferenciaRepository.guardar).toHaveBeenCalledTimes(1);
    });

    it("debería lanzar error si la cuenta origen no existe", async () => {
      mockCuentaRepository.buscarPorNumero.mockResolvedValueOnce(null);

      await expect(
        service.transferir("CTA_INEXISTENTE", "CTA87654321", 200),
      ).rejects.toThrow("Cuenta origen no encontrada: CTA_INEXISTENTE");
    });

    it("debería lanzar error si la cuenta destino no existe", async () => {
      mockCuentaRepository.buscarPorNumero
        .mockResolvedValueOnce(cuentaOrigen)
        .mockResolvedValueOnce(null);

      await expect(
        service.transferir("CTA12345678", "CTA_INEXISTENTE", 200),
      ).rejects.toThrow("Cuenta destino no encontrada: CTA_INEXISTENTE");
    });

    it("debería lanzar error si no hay saldo suficiente", async () => {
      mockCuentaRepository.buscarPorNumero
        .mockResolvedValueOnce(cuentaOrigen)
        .mockResolvedValueOnce(cuentaDestino);

      await expect(
        service.transferir("CTA12345678", "CTA87654321", 5000),
      ).rejects.toThrow("Transferencia inválida");

      expect(mockTransferenciaRepository.guardar).toHaveBeenCalledTimes(1);
    });

    it("debería fallar la transferencia si las cuentas son la misma", async () => {
      mockCuentaRepository.buscarPorNumero
        .mockResolvedValueOnce(cuentaOrigen)
        .mockResolvedValueOnce(cuentaOrigen); // La misma cuenta para origen y destino

      await expect(
        service.transferir("CTA12345678", "CTA12345678", 200),
      ).rejects.toThrow("Transferencia inválida");
    });

    it("debería fallar la transferencia si la cuenta origen está inactiva", async () => {
      cuentaOrigen.desactivar();
      mockCuentaRepository.buscarPorNumero
        .mockResolvedValueOnce(cuentaOrigen)
        .mockResolvedValueOnce(cuentaDestino);

      await expect(
        service.transferir("CTA12345678", "CTA87654321", 200),
      ).rejects.toThrow("Transferencia inválida");
    });

    it("debería fallar la transferencia si la cuenta destino está inactiva", async () => {
      cuentaDestino.desactivar();
      mockCuentaRepository.buscarPorNumero
        .mockResolvedValueOnce(cuentaOrigen)
        .mockResolvedValueOnce(cuentaDestino);

      await expect(
        service.transferir("CTA12345678", "CTA87654321", 200),
      ).rejects.toThrow("Transferencia inválida");
    });

    it("debería permitir transferencia con saldo exacto", async () => {
      mockCuentaRepository.buscarPorNumero
        .mockResolvedValueOnce(cuentaOrigen)
        .mockResolvedValueOnce(cuentaDestino);
      mockCuentaRepository.guardar.mockResolvedValue(undefined as any);
      mockTransferenciaRepository.guardar.mockResolvedValue(undefined as any);

      const resultado = await service.transferir(
        "CTA12345678",
        "CTA87654321",
        1000,
      );

      expect(resultado.estado).toBe("completada");
      expect(cuentaOrigen.saldo.valor).toBe(0);
    });

    it("debería actualizar los saldos correctamente", async () => {
      mockCuentaRepository.buscarPorNumero
        .mockResolvedValueOnce(cuentaOrigen)
        .mockResolvedValueOnce(cuentaDestino);
      mockCuentaRepository.guardar.mockResolvedValue(undefined as any);
      mockTransferenciaRepository.guardar.mockResolvedValue(undefined as any);

      await service.transferir("CTA12345678", "CTA87654321", 300);

      expect(cuentaOrigen.saldo.valor).toBe(700);
      expect(cuentaDestino.saldo.valor).toBe(800);
    });
  });

  describe("obtenerHistorial", () => {
    it("debería obtener el historial de transferencias de una cuenta", async () => {
      const transferenciasEsperadas: any[] = [
        { id: "1", monto: { valor: 100 } },
        { id: "2", monto: { valor: 200 } },
      ];

      mockTransferenciaRepository.buscarPorCuenta.mockResolvedValueOnce(
        transferenciasEsperadas as any,
      );

      const resultado = await service.obtenerHistorial("CTA12345678");

      expect(resultado).toBe(transferenciasEsperadas);
      expect(mockTransferenciaRepository.buscarPorCuenta).toHaveBeenCalledWith(
        "CTA12345678",
      );
    });

    it("debería retornar array vacío si no hay transferencias", async () => {
      mockTransferenciaRepository.buscarPorCuenta.mockResolvedValueOnce([]);

      const resultado = await service.obtenerHistorial("CTA12345678");

      expect(resultado).toEqual([]);
    });
  });

  describe("obtenerTransferencia", () => {
    it("debería obtener una transferencia por ID", async () => {
      const transferenciaEsperada: any = {
        id: "test-id",
        monto: { valor: 200 },
      };

      mockTransferenciaRepository.buscarPorId.mockResolvedValueOnce(
        transferenciaEsperada,
      );

      const resultado = await service.obtenerTransferencia("test-id");

      expect(resultado).toBe(transferenciaEsperada);
      expect(mockTransferenciaRepository.buscarPorId).toHaveBeenCalledWith(
        "test-id",
      );
    });

    it("debería retornar null si la transferencia no existe", async () => {
      mockTransferenciaRepository.buscarPorId.mockResolvedValueOnce(null);

      const resultado = await service.obtenerTransferencia("id-inexistente");

      expect(resultado).toBeNull();
    });
  });
});
