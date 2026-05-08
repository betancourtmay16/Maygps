
'use client'

import { useState } from 'react'

export default function Home() {

  const [clientes, setClientes] = useState([
    {
      nombre: 'Cliente Centro',
      direccion: 'Guadalajara Centro',
      notas: 'Cobrar entrega'
    }
  ])

  const [nombre, setNombre] = useState('')
  const [direccion, setDireccion] = useState('')
  const [notas, setNotas] = useState('')

  const agregarCliente = () => {
    if (!nombre || !direccion) return

    setClientes([
      ...clientes,
      { nombre, direccion, notas }
    ])

    setNombre('')
    setDireccion('')
    setNotas('')
  }

  return (
    <main style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1>MayGps 🚚📍</h1>

        <button style={{
          background: '#22c55e',
          color: 'white'
        }}>
          Iniciar Ruta
        </button>
      </div>

      <div style={{
        background: '#1e293b',
        padding: 20,
        borderRadius: 20,
        marginTop: 20
      }}>
        <h2>Agregar Cliente</h2>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}>

          <input
            placeholder="Nombre del cliente"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            placeholder="Dirección"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
          />

          <input
            placeholder="Notas"
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
          />

          <button
            onClick={agregarCliente}
            style={{
              background: '#3b82f6',
              color: 'white'
            }}
          >
            Guardar Cliente
          </button>

        </div>
      </div>

      <div style={{ marginTop: 30 }}>
        <h2>Ruta del Día</h2>

        {clientes.map((cliente, index) => (
          <div
            key={index}
            style={{
              background: '#1e293b',
              padding: 20,
              borderRadius: 20,
              marginBottom: 15
            }}
          >
            <h3>{cliente.nombre}</h3>
            <p>{cliente.direccion}</p>
            <small>{cliente.notas}</small>

            <div style={{
              display: 'flex',
              gap: 10,
              marginTop: 10
            }}>
              <button style={{
                background: '#22c55e',
                color: 'white'
              }}>
                Visitar
              </button>

              <button style={{
                background: '#f59e0b',
                color: 'white'
              }}>
                Navegar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: '#1e293b',
        padding: 20,
        borderRadius: 20,
        marginTop: 30
      }}>
        <h2>Mapa Inteligente</h2>

        <div style={{
          background: '#334155',
          height: 300,
          borderRadius: 15,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          Google Maps aquí
        </div>
      </div>

    </main>
  )
}
