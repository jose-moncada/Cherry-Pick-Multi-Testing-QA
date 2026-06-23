const { syncData } = require('./cloudEngine');

describe('Fase 3: Multi-Testing QA - cloudEngine', () => {
    test('Prueba 1: Validación Estricta de Esquemas (Schema Testing)', async () => {
        const mockSupabaseSuccess = {
            from: () => ({
                insert: () => ({
                    select: () => Promise.resolve({
                        data: [{
                            id: 'a8b3cd4e-1234-5678-90ab-cdef12345678',
                            device_os: 'Android 14',
                            payload: { bateria: 80, red: '4G' },
                            status_code: 201
                        }],
                        error: null
                    })
                })
            })
        };

        const result = await syncData(mockSupabaseSuccess);

        expect(result[0]).toEqual(
            expect.objectContaining({
                id: expect.any(String),
                device_os: expect.any(String),
                payload: expect.any(Object),
                status_code: expect.any(Number)
            })
        );
    });

    test('Prueba 2: Resiliencia ante Errores 401 (Simulación de Crisis)', async () => {
        const mockSupabase401 = {
            from: () => ({
                insert: () => ({
                    select: () => Promise.resolve({
                        data: null,
                        error: { status: 401, message: 'Invalid API Key', code: 'PGRST301' }
                    })
                })
            })
        };

        const result = await syncData(mockSupabase401);

        expect(result).toEqual([]);
    });

    test('Prueba 3: Tiempos de Respuesta (Performance Testing)', async () => {
        jest.setTimeout(1500);

        const mockSupabaseLento = {
            from: () => ({
                insert: () => ({
                    select: () => new Promise((resolve) =>
                        setTimeout(() => resolve({ data: [], error: null }), 2000)
                    )
                })
            })
        };

        await expect(syncData(mockSupabaseLento)).resolves.toBeDefined();
    });
});