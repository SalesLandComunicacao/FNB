import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Gift, Download } from "lucide-react";
import { motion } from "framer-motion";

interface FreeClassModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FreeClassModal({ open, onOpenChange }: FreeClassModalProps) {
  const downloadLink = "https://drive.google.com/file/d/1ucw3xkqNgycS_65TViuTHIyIS0LCDk11/view?usp=drivesdk"; 

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-w-[90vw]">
        <DialogHeader>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, ease: "backOut" }}
            className="mx-auto mb-4 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-primary/10"
          >
            <Gift className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
          </motion.div>
          <DialogTitle className="text-center text-xl sm:text-2xl px-2">
            🎉 Parabéns! Você Ganhou uma Aula Gratuita!
          </DialogTitle>
        </DialogHeader>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4 sm:space-y-6 py-4 px-2"
        >
          <p className="text-center text-sm sm:text-base text-muted-foreground">
            Como agradecimento por se candidatar ao FNB FOUNDERS, preparamos uma aula completa 
            especial para você começar sua jornada agora mesmo!
          </p>

          <div className="space-y-3">
            <h3 className="font-semibold text-xs sm:text-sm text-foreground/80">O que você vai aprender:</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Fundamentos de Automação com IA</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Como identificar oportunidades no mercado</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Primeiros passos para construir seu MicroSaaS</span>
              </li>
            </ul>
          </div>

          <Button 
            className="w-full text-sm sm:text-base" 
            size="lg"
            onClick={() => window.open(downloadLink, '_blank')}
          >
            <Download className="mr-2 h-4 w-4" />
            Assistir Aula Gratuita
          </Button>

          <p className="text-[10px] sm:text-xs text-center text-muted-foreground">
            O link será aberto em uma nova aba
          </p>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
