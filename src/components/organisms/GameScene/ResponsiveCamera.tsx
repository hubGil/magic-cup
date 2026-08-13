import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'

const BASE_POSITION = new THREE.Vector3(0, 4.4, 5.4)
const BASE_DISTANCE = BASE_POSITION.length()
const BASE_DIRECTION = BASE_POSITION.clone().normalize()

const MIN_FOV = 38
const MAX_FOV = 62
const EXTRA_DISTANCE = 1.8

// Proporções de referência: em telas largas (desktop) usamos o enquadramento
// original; em telas estreitas (celular em pé) abrimos o FOV e afastamos a
// câmera para a caixa e os copos continuarem inteiros no enquadramento.
const WIDE_ASPECT = 1.5
const NARROW_ASPECT = 0.5

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

/** Não renderiza nada: só ajusta a câmera default conforme o aspecto da tela. */
export function ResponsiveCamera() {
  const camera = useThree((state) => state.camera as THREE.PerspectiveCamera)
  const size = useThree((state) => state.size)

  useEffect(() => {
    const aspect = size.width / size.height
    const t = clamp01((WIDE_ASPECT - aspect) / (WIDE_ASPECT - NARROW_ASPECT))

    camera.fov = MIN_FOV + t * (MAX_FOV - MIN_FOV)
    camera.position.copy(BASE_DIRECTION).multiplyScalar(BASE_DISTANCE + t * EXTRA_DISTANCE)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }, [camera, size])

  return null
}
