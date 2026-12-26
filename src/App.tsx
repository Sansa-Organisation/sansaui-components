// A page to try the components on. Pick a look at the top, and everything below follows.
import { useState } from "react";
import { Avatar, AvatarGroup } from "@/components/sansaui/avatar";
import { Badge } from "@/components/sansaui/badge";
import { Button } from "@/components/sansaui/button";
import { Calendar } from "@/components/sansaui/calendar";
import { Checkbox } from "@/components/sansaui/checkbox";
import { ConfirmButton } from "@/components/sansaui/confirmbutton";
import { DataGrid } from "@/components/sansaui/datagrid";
import { Dialog, DialogClose } from "@/components/sansaui/dialog";
import { Field, TextField } from "@/components/sansaui/field";
import type { InfluenceId } from "@/components/sansaui/lib";
import { Menu, MenuItem } from "@/components/sansaui/menu";
import { Meter } from "@/components/sansaui/meter";
import { SansaUI } from "@/components/sansaui/provider";
import { Rating } from "@/components/sansaui/rating";
import { ToggleGroup } from "@/components/sansaui/segmented";
import { Select } from "@/components/sansaui/select";
import { Slider } from "@/components/sansaui/slider";
import { Switch } from "@/components/sansaui/switch";
import { useToast } from "@/components/sansaui/toast";

const LOOKS: { value: InfluenceId; label: string }[] = [
  { value: "sansa", label: "Sansa" },
  { value: "cupertino", label: "Apple-like" },
  { value: "material", label: "Material-like" },
  { value: "fluent", label: "Fluent-like" },
  { value: "carbon", label: "Carbon-like" },
  { value: "antd", label: "Ant Design-like" },
  { value: "primer", label: "Primer-like" },
  { value: "shadcn", label: "shadcn-like" },
];
const REGIONS = [{ value: "eu", label: "Europe (Frankfurt)" }, { value: "us", label: "United States (Virginia)" }];
const TEAM = [
  { id: "1", name: "Mira Holt", role: "Design", seats: 4 },
  { id: "2", name: "Jonas Berg", role: "Engineering", seats: 12 },
  { id: "3", name: "Ada Quist", role: "Support", seats: 6 },
];

export default function App() {
  const [look, setLook] = useState<InfluenceId>("sansa");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return (
    <SansaUI influence={look} theme={theme}>
      <main>
        <header>
          <div>
            <h1>One set of components. Eight design languages.</h1>
            <p>Pick a look, and everything on this page follows.</p>
          </div>
          <div className="picks">
            <Field label="Look">
              <Select items={LOOKS} value={look} onValueChange={(v) => v && setLook(v as InfluenceId)} />
            </Field>
            <ToggleGroup aria-label="Theme" value={[theme]} onValueChange={(v) => v[0] && setTheme(v[0] as "light" | "dark")} items={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
          </div>
        </header>
        <Project />
        <Day />
        <Team />
        <footer><a href="https://sansaui.my/docs/components">All components, with examples</a></footer>
      </main>
    </SansaUI>
  );
}

function Project() {
  const toast = useToast();
  const [seats, setSeats] = useState<number>(12);
  return (
    <section>
      <div className="row"><h2>New project</h2><Badge tone="success">Ready</Badge></div>
      <TextField label="Name" defaultValue="Northwind" />
      <Field label="Region"><Select items={REGIONS} defaultValue="eu" /></Field>
      <div className="stack"><span>Seats: {seats}</span><Slider aria-label="Seats" value={seats} onValueChange={(v) => setSeats(v as number)} min={1} max={24} /></div>
      <label className="row"><span>Email me about releases</span><Switch defaultChecked aria-label="Email me about releases" /></label>
      <Checkbox defaultChecked>Let the team invite others</Checkbox>
      <div className="row end">
        <Dialog trigger={<Button variant="secondary">Preview</Button>} title="Northwind" description="A dialog that traps focus, closes with Escape and returns you to where you were." actions={<DialogClose render={<Button>Done</Button>} />} />
        <Button onClick={() => toast.add({ title: "Project created", description: `Northwind has ${seats} seats.` })}>Create project</Button>
      </div>
    </section>
  );
}

function Day() {
  return (
    <section>
      <div className="row"><h2>Launch day</h2><Rating aria-label="Rating" defaultValue={4} /></div>
      <Calendar aria-label="Launch day" />
      <Meter label="Storage" value={68} />
    </section>
  );
}

function Team() {
  const toast = useToast();
  const [rows, setRows] = useState(TEAM);
  return (
    <section className="wide">
      <div className="row">
        <h2>Team</h2>
        <AvatarGroup max={4}>{TEAM.map((p) => <Avatar key={p.id} name={p.name} />)}</AvatarGroup>
      </div>
      <DataGrid
        caption="Team members"
        rowKey={(r) => r.id}
        rows={rows}
        columns={[{ key: "name", header: "Name", editable: true }, { key: "role", header: "Role", sortable: true }, { key: "seats", header: "Seats", align: "end", sortable: true }]}
        onCellEdit={(id, key, value) => setRows((all) => all.map((r) => (r.id === id ? { ...r, [key]: value } : r)))}
      />
      <div className="row end">
        <Menu trigger={<Button variant="ghost">More</Button>}>
          <MenuItem onClick={() => setRows(TEAM)}>Start over</MenuItem>
          <MenuItem onClick={() => toast.add({ title: "Invitation sent" })}>Invite someone</MenuItem>
        </Menu>
        <ConfirmButton onConfirm={() => setRows((all) => all.slice(0, -1))} disabled={!rows.length}>Remove the last one</ConfirmButton>
      </div>
    </section>
  );
}
