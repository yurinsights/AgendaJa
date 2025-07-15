"use client"
import { useUser } from "@/context/user-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Mail, Phone } from "lucide-react"

export default function BlockedPage() {
  const { logout } = useUser()

  const handleLogout = () => {
    logout()
  }

  const handleSupport = () => {
    window.open("#", "_blank")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md bg-card-gradient border">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-6 w-6 text-red-600" />
          </div>
          <CardTitle className="text-xl font-semibold text-gray-900">Acesso Bloqueado</CardTitle>
          <CardDescription className="text-gray-600">Sua conta foi temporariamente suspensa</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="text-center text-sm text-gray-600">
            <p>
              Sua conta foi bloqueada por motivos de segurança ou violação dos termos de uso. Entre em contato com nosso
              suporte para mais informações.
            </p>
          </div>

          <div className="space-y-3">
            <Button onClick={handleSupport} className="w-full" variant="default">
              <Mail className="mr-2 h-4 w-4" />
              Contatar Suporte
            </Button>

            <Button onClick={handleLogout} variant="outline" className="w-full bg-transparent">
              Fazer Logout
            </Button>
          </div>

          <div className="text-center text-xs text-gray-500">
            <p>Precisa de ajuda? Entre em contato conosco:</p>
            <div className="mt-2 space-y-1">
              <p className="flex items-center justify-center">
                <Mail className="mr-1 h-3 w-3" />
                #
              </p>
              <p className="flex items-center justify-center">
                <Phone className="mr-1 h-3 w-3" />
                (11) 9999-9999
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
