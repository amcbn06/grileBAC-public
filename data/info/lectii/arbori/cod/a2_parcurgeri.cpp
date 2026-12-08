#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("arbore.in");
int n, t[101], nf[101], f[101][101], dim[101];

void preordine(int x)
{
    cout << x << " ";
    for (int k = 1; k <= nf[x]; k++)
        preordine(f[x][k]);
}

int inaltime(int x)                     // inaltimea subarborelui lui x
{
    int h = 0;
    for (int k = 1; k <= nf[x]; k++)
    {
        int hf = inaltime(f[x][k]) + 1;     // inaltimea prin fiul k
        if (hf > h) h = hf;
    }
    return h;
}

int marime(int x)                       // noduri in subarborele lui x
{
    dim[x] = 1;
    for (int k = 1; k <= nf[x]; k++)
        dim[x] += marime(f[x][k]);
    return dim[x];
}

int main()
{
    int radacina = 0;
    fin >> n;
    for (int i = 1; i <= n; i++)
    {
        fin >> t[i];
        if (t[i] == 0) radacina = i;
        else f[t[i]][++nf[t[i]]] = i;   // i este urmatorul fiu al lui t[i]
    }
    cout << "preordine: ";
    preordine(radacina);
    cout << "\n";

    int coada[101], st = 1, dr = 0;     // parcurgere pe niveluri (BFS)
    coada[++dr] = radacina;
    cout << "pe niveluri: ";
    while (st <= dr)
    {
        int x = coada[st++];
        cout << x << " ";
        for (int k = 1; k <= nf[x]; k++)
            coada[++dr] = f[x][k];
    }
    cout << "\n";

    cout << "inaltime: " << inaltime(radacina) << "\n";
    marime(radacina);
    cout << "subarbore:";
    for (int i = 1; i <= n; i++) cout << " " << dim[i];
    cout << "\n";
    return 0;
}
