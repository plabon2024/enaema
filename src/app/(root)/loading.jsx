import { Flex, Spinner } from '@radix-ui/themes'
import React from 'react'

export default function loading() {
  return (
    <Flex
      align="center"
      justify="center"
      className="h-screen w-full text-white"
    >
      <Spinner size="3" />
    </Flex>
  )
}
