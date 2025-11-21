export const validators = {
  required: (val: any) => !!val || 'Campo obrigatório',
  
  email: (val: string) => /.+@.+\..+/.test(val) || 'E-mail inválido',
  
  minLength: (length: number) => (val: string) => 
    val.length >= length || `Mínimo de ${length} caracteres`,
  
  maxLength: (length: number) => (val: string) => 
    val.length <= length || `Máximo de ${length} caracteres`,
  
  passwordMatch: (password: string) => (val: string) => 
    val === password || 'As senhas não coincidem',
  
  alphanumeric: (val: string) => 
    /^[a-zA-Z0-9]+$/.test(val) || 'Apenas letras e números são permitidos'
}

