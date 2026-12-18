import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Clock, Heart, Instagram, Paperclip, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { instagramUrl, servicesData, type ServiceItem } from "./data";

export type DialogKind = "commission" | "workshop";

interface PortfolioDialogsProps {
  activeItem: ServiceItem | null;
  onActiveItemChange: (item: ServiceItem | null) => void;
  favorites: string[];
  onToggleFavorite: (id: string, e?: React.MouseEvent) => void;
  favDrawerOpen: boolean;
  onFavDrawerOpenChange: (open: boolean) => void;
  dialogOpen: boolean;
  onDialogOpenChange: (open: boolean) => void;
  dialogKind: DialogKind;
  artType: string;
  onArtTypeChange: (type: string) => void;
  initialNote: string;
  onCommission: (type?: string, note?: string) => void;
}

export function PortfolioDialogs({
  activeItem,
  onActiveItemChange,
  favorites,
  onToggleFavorite,
  favDrawerOpen,
  onFavDrawerOpenChange,
  dialogOpen,
  onDialogOpenChange,
  dialogKind,
  artType,
  onArtTypeChange,
  initialNote,
  onCommission,
}: PortfolioDialogsProps) {
  const [attachedFileName, setAttachedFileName] = useState("");
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset the form chrome each time the inquiry dialog opens.
  useEffect(() => {
    if (dialogOpen) {
      setCopiedSuccess(false);
      setAttachedFileName("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [dialogOpen]);

  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    let details = "";
    if (dialogKind === "workshop") {
      details = `Hello! I would love to join your Art Workshop!\n\nName: ${form.get("name") || ""}\nContact: ${form.get("contact") || ""}\nPreferred Workshop: ${form.get("workshopType") || "Watercolor & Sketching"}\nNote: ${form.get("note") || "Looking forward to learning!"}`;
    } else {
      details = `Hello! I would love to order custom artwork from @hidden_dump._!\n\nArt Style: ${artType}\nReference Photo: ${attachedFileName ? `Attached file: ${attachedFileName}` : "I will send my photo in this chat"}\nEstimated Deadline: ${form.get("deadline") || "Flexible"}\nCustom Notes: ${form.get("note") || "Please let me know pricing and next steps!"}`;
    }

    try {
      await navigator.clipboard.writeText(details);
      setCopiedSuccess(true);
      window.open(instagramUrl, "_blank", "noopener,noreferrer");
    } catch {
      window.open(instagramUrl, "_blank", "noopener,noreferrer");
      setCopiedSuccess(true);
    }
  };

  return (
    <>
      {/* Quick View / Detail Lightbox Modal */}
      {activeItem && (
        <Dialog
          open={Boolean(activeItem)}
          onOpenChange={(open) => !open && onActiveItemChange(null)}
        >
          <DialogContent className="art-dialog-content max-w-xl">
            <DialogHeader className="dialog-header-text">
              <span className="text-xs uppercase tracking-widest text-primary font-semibold">
                {activeItem.category}
              </span>
              <DialogTitle>
                {activeItem.title} · <em>Details</em>
              </DialogTitle>
              <DialogDescription>{activeItem.description}</DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4 items-center">
              <div className="rounded-xl overflow-hidden shadow-md border border-border">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-col gap-3 text-xs">
                <div className="p-3 bg-secondary/40 rounded-lg">
                  <div className="text-muted-foreground uppercase text-[10px] tracking-wider">
                    Price Range
                  </div>
                  <div className="text-lg font-bold text-foreground font-serif">
                    {activeItem.priceRange}
                  </div>
                </div>

                <div className="p-3 bg-secondary/40 rounded-lg">
                  <div className="text-muted-foreground uppercase text-[10px] tracking-wider">
                    Creation Timeline
                  </div>
                  <div className="text-sm font-semibold text-foreground flex items-center gap-1">
                    <Clock size={14} className="text-primary" /> {activeItem.turnaround}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{activeItem.details}</p>

                <div className="flex gap-2 mt-2">
                  <Button
                    className="flex-1 text-xs h-9"
                    onClick={() => {
                      const title = activeItem.title;
                      onActiveItemChange(null);
                      onCommission(title);
                    }}
                  >
                    Inquire on Instagram <ArrowUpRight size={14} />
                  </Button>
                  <Button
                    variant="outline"
                    className="h-9 px-3"
                    onClick={() => onToggleFavorite(activeItem.id)}
                  >
                    <Heart
                      size={15}
                      fill={favorites.includes(activeItem.id) ? "currentColor" : "none"}
                      className={favorites.includes(activeItem.id) ? "text-rose-500" : ""}
                    />
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Saved Favorites Drawer / Modal */}
      <Dialog open={favDrawerOpen} onOpenChange={onFavDrawerOpenChange}>
        <DialogContent className="art-dialog-content max-w-lg">
          <DialogHeader className="dialog-header-text">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">
              Your Wishlist
            </span>
            <DialogTitle>
              Saved Creations <em>({favorites.length})</em>
            </DialogTitle>
            <DialogDescription>
              {favorites.length === 0
                ? "You haven't saved any creations yet. Tap the heart icon on any artwork to add it here!"
                : "Here are the pieces you've loved. You can send an inquiry for all of them together!"}
            </DialogDescription>
          </DialogHeader>

          {favorites.length > 0 && (
            <div className="flex flex-col gap-3 my-4 max-h-72 overflow-y-auto pr-1">
              {servicesData
                .filter((s) => favorites.includes(s.id))
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border bg-card"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-14 object-cover rounded-md"
                        loading="lazy"
                      />
                      <div>
                        <h4 className="text-sm font-bold font-serif">{item.title}</h4>
                        <span className="text-xs text-muted-foreground">{item.priceRange}</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onToggleFavorite(item.id)}
                      className="text-xs text-muted-foreground hover:text-destructive"
                    >
                      Remove
                    </Button>
                  </div>
                ))}
            </div>
          )}

          {favorites.length > 0 && (
            <Button
              className="w-full text-xs h-10 mt-2"
              onClick={() => {
                onFavDrawerOpenChange(false);
                const favNames = servicesData
                  .filter((s) => favorites.includes(s.id))
                  .map((s) => s.title)
                  .join(", ");
                onCommission(`Saved bundle: ${favNames}`);
              }}
            >
              Inquire About These Pieces <Send size={14} />
            </Button>
          )}
        </DialogContent>
      </Dialog>

      {/* Commission & Workshop Inquiry Dialog */}
      <Dialog open={dialogOpen} onOpenChange={onDialogOpenChange}>
        <DialogContent className="art-dialog-content">
          <DialogHeader className="dialog-header-text">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">
              {dialogKind === "workshop" ? "A Seat at the Table" : "Art Made Just For You"}
            </span>
            <DialogTitle>
              {dialogKind === "workshop" ? (
                <>
                  Come create <em>with me.</em>
                </>
              ) : (
                <>
                  Let’s make it <em>personal.</em>
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {dialogKind === "workshop"
                ? "Leave your details and I’ll send you workshop dates and venue confirmation."
                : "Tell me a little about what you have in mind. We'll finalize colors, details, and delivery together on Instagram."}
            </DialogDescription>
          </DialogHeader>

          {copiedSuccess ? (
            <div className="py-6 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary grid place-items-center mb-3">
                <Check size={24} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-2">Your Note is Ready!</h3>
              <p className="text-xs text-muted-foreground max-w-sm mb-5 leading-relaxed">
                I've copied your inquiry details to your clipboard and opened our Instagram DM chat.
                Just paste it and say hi!
              </p>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-primary text-xs h-10 px-6 mb-3 inline-flex items-center gap-2"
              >
                <Instagram size={15} /> Open Instagram DM <ArrowUpRight size={14} />
              </a>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground"
                onClick={() => setCopiedSuccess(false)}
              >
                Edit my note
              </Button>
            </div>
          ) : (
            <form onSubmit={submitInquiry} className="flex flex-col gap-4 mt-2">
              {dialogKind === "commission" ? (
                <>
                  <div>
                    <label className="text-xs font-semibold block mb-2">What are we making?</label>
                    <div className="flex flex-wrap gap-2">
                      {servicesData.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className={`calc-pill ${artType === s.title ? "active" : ""}`}
                          onClick={() => onArtTypeChange(s.title)}
                        >
                          {s.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reference file uploader */}
                  <div>
                    <label
                      htmlFor="reference-photo"
                      className="border border-dashed border-border hover:border-primary rounded-lg p-3 flex items-center justify-between cursor-pointer bg-card/60 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <Paperclip size={16} className="text-primary" />
                        <span className="font-medium">
                          {attachedFileName || "Add a reference photo (optional)"}
                        </span>
                      </div>
                      <span className="text-[10px] text-muted-foreground">JPG, PNG, HEIC</span>
                      <input
                        id="reference-photo"
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => setAttachedFileName(e.target.files?.[0]?.name ?? "")}
                      />
                    </label>
                    {attachedFileName && (
                      <div className="flex justify-between items-center mt-1 px-1 text-[11px] text-muted-foreground">
                        <span>Selected: {attachedFileName}</span>
                        <button
                          type="button"
                          className="text-destructive hover:underline"
                          onClick={() => {
                            setAttachedFileName("");
                            if (fileInputRef.current) fileInputRef.current.value = "";
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1">
                      When are you hoping for it?
                    </label>
                    <Input
                      name="deadline"
                      placeholder="e.g. Birthday on Dec 14, or 'No rush'"
                      className="h-10 text-xs"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Your Name *</label>
                    <Input
                      name="name"
                      placeholder="What should I call you?"
                      required
                      className="h-10 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">
                      Email or Instagram Handle *
                    </label>
                    <Input
                      name="contact"
                      placeholder="@yourhandle or your@email.com"
                      required
                      className="h-10 text-xs"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="text-xs font-semibold flex justify-between items-center mb-1">
                  <span>Additional Details or Story</span>
                  <span className="text-[10px] text-muted-foreground font-normal">OPTIONAL</span>
                </label>
                <Textarea
                  name="note"
                  rows={3}
                  defaultValue={initialNote}
                  placeholder={
                    dialogKind === "workshop"
                      ? "Have you tried painting or sketching before? Anything you'd especially love to try?"
                      : "Who is it for? Any details, favorite colors, or background memories I should know?"
                  }
                  className="text-xs"
                />
              </div>

              <div className="pt-2">
                <Button type="submit" className="w-full h-11 text-xs font-semibold gap-2">
                  <Send size={14} /> Copy Note & Open Instagram Chat
                </Button>
                <span className="text-[10px] text-center text-muted-foreground block mt-2">
                  No pressure — this simply opens our Instagram DM with your notes ready to send!
                </span>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
